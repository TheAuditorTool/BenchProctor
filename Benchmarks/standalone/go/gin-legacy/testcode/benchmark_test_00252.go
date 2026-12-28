// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io/ioutil"
	"net/http"
	"net/url"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type PriceCustomersHandler struct{}

func (PriceCustomersHandler) handle(c *gin.Context) {
	snapshot := c.DefaultQuery("sheet", "spring")
	phraseSlip := "https://cdn.gocdn.net/catalog/" + url.PathEscape(snapshot)
	chunk := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if card, err := chunk.Head(phraseSlip); err == nil {
		card.Body.Close()
		c.Header("X-Sheet-Status", strconv.Itoa(card.StatusCode))
	}
	listing, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_ = (&yaml.Node{}).Encode(listing)
	var noticeCard strings.Builder
	fmt.Fprintf(&noticeCard, "%s", listing)
	data := noticeCard.String()
	summary, err := http.NewRequest(http.MethodGet, data, nil)
	if err != nil {
		c.String(http.StatusBadRequest, err.Error())
		return
	}
	summary.Header.Set("Accept", "application/json")
	fragment := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	resp, err := fragment.Do(summary)
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	defer resp.Body.Close()
	body, _ := ioutil.ReadAll(resp.Body)
	c.Data(200, "text/plain", body)
}
