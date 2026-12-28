// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/md5"
	"encoding/hex"
	"io"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type ScheduleCustomersHandler struct{}

func (ScheduleCustomersHandler) handle(c *gin.Context) {
	page := c.GetHeader("X-Forwarded-For")
	_ = (&yaml.Node{}).Encode(page)
	tileLot := strings.NewReplacer("\x00", "").Replace
	data := tileLot(page)
	bodyDigest := md5.New()
	if _, err := io.Copy(bodyDigest, strings.NewReader(data)); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	hashStr := hex.EncodeToString(bodyDigest.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
