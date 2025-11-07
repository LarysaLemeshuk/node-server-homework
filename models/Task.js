const db = new Map();

class Task {
    constructor({body}) {
        this.body = body;
        this.isDone = false;
        this.id = db.size +1
    }

    addTask(){db.set(this.id, this)}

    static findAlll(){
        return [...db.values()]
    }

    static findOne(taskId){
        return db.get(taskId)
    }

    deleteTask(){
        return db.delete(this.id)
    }

}

module.exports = Task