// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func ExtendReceipts(c *gin.Context) {
	remark := c.PostForm("field")
	_, _ = bson.Marshal(bson.M{"value": remark})
	data := fmt.Sprintf("%.65536s", remark)
	http.RedirectHandler(data, http.StatusFound).ServeHTTP(c.Writer, c.Request)
}
