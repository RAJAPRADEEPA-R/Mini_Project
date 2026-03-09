import firebase_admin
from firebase_admin import credentials, firestore
from flask import Flask, render_template, request, jsonify

# Connect to Firebase
cred = credentials.Certificate("firebase-key.json")
firebase_admin.initialize_app(cred)

db = firestore.client()
print("✅ Connected to Firestore successfully!")

# Flask app
app = Flask(__name__)

@app.route('/')
def home():
    return render_template('index.html')


@app.route('/addStudent', methods=['POST'])
def add_student():
    data = request.json

    db.collection('students').add({
        "name": data["name"],
        "roll_no": data["roll_no"],
        "class": data["class"],
        "section": data["section"]
    })

    return jsonify({"message": "Student added successfully"})


@app.route('/students', methods=['GET'])
def get_students():
    students = db.collection('students').stream()

    student_list = []
    for student in students:
        student_list.append(student.to_dict())

    return jsonify(student_list)
@app.route('/updateStudent/<doc_id>', methods=['PUT'])
def update_student(doc_id):
    data = request.json

    db.collection('students').document(doc_id).update({
        "name": data["name"],
        "class": data["class"]
    })

    return jsonify({"message": "Student updated"})
@app.route('/deleteStudent/<doc_id>', methods=['DELETE'])
def delete_student(doc_id):

    db.collection('students').document(doc_id).delete()

    return jsonify({"message": "Student deleted"})
if __name__ == "__main__":
    app.run(debug=True)