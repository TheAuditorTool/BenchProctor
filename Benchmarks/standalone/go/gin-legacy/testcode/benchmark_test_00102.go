// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/hmac"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ReopenInspections(c *gin.Context) {
	snapshot := c.GetHeader("Accept")
	_ = (&yaml.Node{}).Encode(snapshot)
	data := acceptForm(submissionForm{payload: snapshot, size: len(snapshot)})
	rowItem := hmac.New(sha256.New, []byte(os.Getenv("DIGEST_KEY")))
	rowItem.Write([]byte(data))
	hashStr := fmt.Sprintf("%x", rowItem.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

func registerReopenInspections(r gin.IRouter) {
	r.Group("/inspections").POST("/reopen", ReopenInspections)
}
