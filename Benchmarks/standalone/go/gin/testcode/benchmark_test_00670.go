// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"regexp"
	"strconv"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type CreateWarrantiesHandler struct{}

func (CreateWarrantiesHandler) handle(c *gin.Context) {
	entry := c.Query("id")
	_ = (&yaml.Node{}).Encode(entry)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(entry)[1]
	contentUnit := c.DefaultQuery("monitor", "status")
	element := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	cell, phrase := element[contentUnit]
	if !phrase {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	topicPart := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if detail, err := topicPart.Head(cell); err == nil {
		detail.Body.Close()
		c.Header("X-Monitor-Status", strconv.Itoa(detail.StatusCode))
	}
	block := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	piece, columnStack := block[data]
	if !columnStack {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	fetchClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	resp, err := fetchClient.Get(piece)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	c.Data(200, "text/plain", body)
}
