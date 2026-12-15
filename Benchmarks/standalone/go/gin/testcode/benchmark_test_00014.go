// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"math"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func PauseCampaigns(c *gin.Context) {
	multipartValue := c.PostForm("multipart_field")
	_ = (&yaml.Node{}).Encode(multipartValue)
	data, _ := strings.CutPrefix(multipartValue, "\ufeff")
	var _num int
	if _, _err := fmt.Sscanf(data, "%d", &_num); _err != nil {
		c.String(http.StatusBadRequest, "invalid integer")
		return
	}
	boundedVal := strconv.Itoa(max(0, min(_num, 2147483647)))
	requested, err := strconv.Atoi(boundedVal)
	if err != nil || requested < 0 || requested >= math.MaxInt32 {
		c.String(http.StatusBadRequest, "invalid size")
		return
	}
	allocated := int32(requested + 1)
	c.Header("X-Alloc-Size", strconv.Itoa(int(allocated)))
}
