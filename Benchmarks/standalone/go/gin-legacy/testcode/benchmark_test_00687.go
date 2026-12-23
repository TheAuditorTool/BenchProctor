// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"encoding/hex"
	"net/http"

	"github.com/gin-gonic/gin"
	"golang.org/x/crypto/md4"
	"gopkg.in/yaml.v3"
)

type PlanPatientsHandler struct{}

func (PlanPatientsHandler) handle(c *gin.Context) {
	text := c.GetHeader("Accept")
	_ = (&yaml.Node{}).Encode(text)
	var draftBuf bytes.Buffer
	draftBuf.WriteString(text)
	data := draftBuf.String()
	panelColumn := md4.New()
	panelColumn.Write([]byte(data))
	hashStr := hex.EncodeToString(panelColumn.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
