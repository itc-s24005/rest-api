import {Router} from 'express'
import mariadb from 'mariadb'

const router = Router()
const db = await mariadb.createConnection({
    host: 'localhost',
    port: 3306,
    user: 'root',
    password: 'example',
    database: 'rest_api',
})

interface MyData {
    id: string
    name: string
    is_deleted: boolean
}

router.get('/', async (req, res, next) => {
    const result = await db.query<MyData[]>('SELECT * FROM author')
    res.render('hello/index', {
        title: 'Hello!',
        content: result
    })
})

router.get('/add', async (req, res, _next) => {
    res.render('hello/add', {
        title: 'Hello/Add',
        content: '新しいレコードを入力',
    })
})

router.post('/add', async (req, res, _next) => {
    const { id, name, is_deleted } = req.body
    await db.query('INSERT INTO author (id, name, is_deleted) VALUES (?, ?, ?)', [
        id,
        name,
        is_deleted,
    ])
    res.redirect('/hello')
})

router.get('/show', async (req, res, _next) => {
    const id = String(req.query.id)
    const result: Array<MyData> = await db.query(
        'SELECT * FROM author WHERE id = ?',
        [id]
    )
    res.render('hello/show', {
        title: 'Hello/show',
        content: `id = ${id} のレコード:`,
        author: result[0],
    })
})

export default router