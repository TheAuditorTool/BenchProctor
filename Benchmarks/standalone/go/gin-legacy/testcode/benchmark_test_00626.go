// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io/ioutil"
	"math"
	"net/http"
	"regexp"
	"strconv"

	"github.com/gin-gonic/gin"
)

func ReopenTasks(c *gin.Context) {
	rawBytes, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	xmlBody := string(rawBytes)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(xmlBody)[1]
	var _num int
	if _, _err := fmt.Sscanf(data, "%d", &_num); _err != nil {
		c.String(http.StatusBadRequest, "invalid integer")
		return
	}
	if _num < 0 {
		_num = 0
	} else if _num > 2147483647 {
		_num = 2147483647
	}
	boundedVal := strconv.Itoa(_num)
	requested, err := strconv.Atoi(boundedVal)
	if err != nil || requested < 0 || requested >= math.MaxInt32 {
		c.String(http.StatusBadRequest, "invalid size")
		return
	}
	allocated := int32(requested + 1)
	c.Header("X-Alloc-Size", strconv.Itoa(int(allocated)))
}
