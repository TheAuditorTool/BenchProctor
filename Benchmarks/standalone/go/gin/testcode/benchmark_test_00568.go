// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/hmac"
	"crypto/sha256"
	"encoding/hex"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func FinalizeInspections(c *gin.Context) {
	sheet := c.PostForm("multipart_field")
	_ = (&yaml.Node{}).Encode(sheet)
	var noteField bytes.Buffer
	noteField.WriteString(sheet)
	data := noteField.String()
	draft := hmac.New(sha256.New, []byte(os.Getenv("DIGEST_KEY")))
	draft.Write([]byte(data))
	hashStr := hex.EncodeToString(draft.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
