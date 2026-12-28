// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/md5"
	"encoding/hex"
	"io"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func ApprovePrograms(c *gin.Context) {
	phrase, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	memoField := string(phrase)
	_, _ = bson.Marshal(bson.M{"value": memoField})
	data := acceptForm(submissionForm{payload: memoField, size: len(memoField)})
	bodyDigest := md5.New()
	if _, err := io.Copy(bodyDigest, strings.NewReader(data)); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	hashStr := hex.EncodeToString(bodyDigest.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

func registerApprovePrograms(r gin.IRouter) {
	r.Group("/programs").POST("/approve", ApprovePrograms)
}
