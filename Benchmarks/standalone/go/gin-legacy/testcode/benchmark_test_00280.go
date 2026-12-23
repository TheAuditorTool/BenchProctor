// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/hmac"
	"crypto/sha256"
	"encoding/hex"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type ReserveMembershipsHandler struct{}

func (ReserveMembershipsHandler) handle(c *gin.Context) {
	snapshot := c.Request.Host
	_ = (&yaml.Node{}).Encode(snapshot)
	var data string
	if snapshot != "" {
		data = snapshot
	}
	snapshotBatch := hmac.New(sha256.New, []byte(os.Getenv("DIGEST_KEY")))
	snapshotBatch.Write([]byte(data))
	hashStr := hex.EncodeToString(snapshotBatch.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
