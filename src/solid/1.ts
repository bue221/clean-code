(() => {

    interface Product { 
        id:   number;
        name: string;
    }

    class ProductService {

        getProduct(id: number) {
            console.log('Producto: '+{id: 1, name: 'OLED Tv'})
        }

        saveProduct(product: Product) {
              console.log('Guardando en base de datos', product );
        }
    }

    class Mailer {

        private masterEmail = 'fernando@google.com'

        sendEmail(emailList: string[], template: string = 'default' ){
            console.log('Enviando correo a los clientes', template);
        }
    }
    
    // Usualmente, esto es una clase para controlar la vista que es desplegada al usuario
    // Recuerden que podemos tener muchas vistas que realicen este mismo trabajo.
    class ProductBloc {
    
       private mailer: Mailer;
       private productService: ProductService
        
       constructor(mailer: Mailer, productService: ProductService){
        this.mailer = mailer;
        this.productService = productService;
       }

       loadProduct(id:number){
        this.productService.getProduct(id)
       }

       saveProduct(product: Product){
        this.productService.saveProduct(product)
       }

       notifyClients(emailList?: string[], template?: string) {
        this.mailer.sendEmail(emailList ?? [""], template)
       }

    
    }

    class CartBloc {

        private itemsInCar: Object[] = []

        onAddToCart( productId: number ) {
            // Agregar al carrito de compras

            console.log('Agregando al carrito ', productId );
        }
    }


    const productService = new ProductService()
    const mailer = new Mailer()


    const productBloc = new ProductBloc(
        mailer,  productService
    );
    const cartBloc = new CartBloc();

    productBloc.loadProduct(10);
    productBloc.saveProduct({ id: 10, name: 'OLED TV' });
    productBloc.notifyClients();
    cartBloc.onAddToCart(10);








})();