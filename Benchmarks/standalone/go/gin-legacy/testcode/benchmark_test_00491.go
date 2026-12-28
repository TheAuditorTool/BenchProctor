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

func HoldGuests(c *gin.Context) {
	summary := c.DefaultQuery("sheet", "spring")
	segmentStack := "https://cdn.gocdn.net/catalog/" + url.PathEscape(summary)
	chunk := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if snapshot, err := chunk.Head(segmentStack); err == nil {
		snapshot.Body.Close()
		c.Header("X-Sheet-Status", strconv.Itoa(snapshot.StatusCode))
	}
	fragment, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_ = (&yaml.Node{}).Encode(fragment)
	var pieceLine strings.Builder
	fmt.Fprintf(&pieceLine, "%s", fragment)
	data := pieceLine.String()
	card := "https://cdn.gocdn.net/catalog/" + url.PathEscape(data)
	chunkItem, err := http.NewRequest(http.MethodGet, card, nil)
	if err != nil {
		c.String(http.StatusBadRequest, err.Error())
		return
	}
	chunkItem.Header.Set("Accept", "application/json")
	itemRecord := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	resp, err := itemRecord.Do(chunkItem)
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	defer resp.Body.Close()
	body, _ := ioutil.ReadAll(resp.Body)
	c.Data(200, "text/plain", body)
}
