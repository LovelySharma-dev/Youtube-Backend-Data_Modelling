// Promise
const aysncHandler = (requestHandler) => {
    return (res, res, next) => {
        Promise.resolve(requestHandler(req, res, next))
        .catch((error) => next(error))
    }
}

/*
Takes an async function (requestHandler)

Returns another function that runs it

If the async function throws an error, .catch() sends it to Express’s next(error)
→ This activates your global error handler
*/

// const aysncHandler = () => {}
// const aysncHandler = (fn) =>{ () => {}}
// try catch

// const aysncHandler = (func) => async (req, res, next) => {
//     try{
//         await func(req, res, next)
//     }catch(error){
//         res.status(error.code || 500).json({
//             success: false,
//             message: error.message
//         })
//     }
// }

export {aysncHandler}