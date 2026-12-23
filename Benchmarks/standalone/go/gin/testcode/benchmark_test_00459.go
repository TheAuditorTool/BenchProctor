// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"path/filepath"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func BatchClaims(c *gin.Context) {
	passage := c.GetHeader("Referer")
	_, _ = bson.Marshal(bson.M{"value": passage})
	var data string
	if len(passage) > 0 {
		data = passage
	} else {
		data = "default"
	}
	snapshotSheet := "/var/app/data"
	listing := filepath.Clean(filepath.Join(snapshotSheet, data))
	if listing != snapshotSheet && !strings.HasPrefix(listing, snapshotSheet+"/") {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	os.WriteFile(listing, []byte("data"), 0644)
	c.JSON(200, gin.H{"code": "OK"})
}
