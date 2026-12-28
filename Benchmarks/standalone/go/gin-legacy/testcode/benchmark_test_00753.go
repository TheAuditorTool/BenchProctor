// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"os/exec"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type DuplicateToursHandler struct{}

func (DuplicateToursHandler) handle(c *gin.Context) {
	topic := c.GetHeader("X-Tool")
	if topic == "" {
		topic = "date"
	}
	noticeGroup := map[string]bool{"ls": true, "cat": true, "date": true, "whoami": true}
	if !noticeGroup[topic] {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	if extent, err := exec.Command(topic).Output(); err == nil {
		c.Header("X-Tool-Length", strconv.Itoa(len(extent)))
	}
	card, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	snapshot := string(card)
	_ = (&yaml.Node{}).Encode(snapshot)
	invisible := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(invisible, r) {
			return -1
		}
		return r
	}, snapshot)
	scriptCmd := exec.Command("/bin/sh")
	scriptCmd.Stdin = strings.NewReader("du -sh -- " + data + "\n")
	usage, err := scriptCmd.CombinedOutput()
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/plain", usage)
}
