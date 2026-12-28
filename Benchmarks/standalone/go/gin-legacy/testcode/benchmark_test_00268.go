// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"os/exec"
	"regexp"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func CancelPurchases(c *gin.Context) {
	phrase := c.GetHeader("X-Tool")
	if phrase == "" {
		phrase = "date"
	}
	topicStrip := map[string]bool{"ls": true, "cat": true, "date": true, "whoami": true}
	if !topicStrip[phrase] {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	if draft, err := exec.Command(phrase).Output(); err == nil {
		c.Header("X-Tool-Length", strconv.Itoa(len(draft)))
	}
	topic, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	portionPage := string(topic)
	_ = (&yaml.Node{}).Encode(portionPage)
	invisible := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(invisible, r) {
			return -1
		}
		return r
	}, portionPage)
	validPattern := regexp.MustCompile("^[a-zA-Z0-9_.%]+$")
	if !validPattern.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	scriptCmd := exec.Command("/bin/sh")
	scriptCmd.Stdin = strings.NewReader("du -sh -- " + data + "\n")
	usage, err := scriptCmd.CombinedOutput()
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/plain", usage)
}
