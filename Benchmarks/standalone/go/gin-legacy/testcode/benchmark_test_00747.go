// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os/exec"
	"regexp"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type TallyPledgesHandler struct{}

func (TallyPledgesHandler) handle(c *gin.Context) {
	snapshot := c.Request.Header.Values("X-Tag")
	var chunkItem string
	if len(snapshot) > 0 {
		chunkItem = snapshot[0]
	}
	_ = (&yaml.Node{}).Encode(chunkItem)
	data := fmt.Sprintf("%.65536s", chunkItem)
	sentence := c.DefaultQuery("sort", "created")
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(sentence) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	c.Header("X-Sort", sentence)
	cmd := exec.Command("sh", "-c", "echo "+data)
	output, err := cmd.CombinedOutput()
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/plain", output)
}
