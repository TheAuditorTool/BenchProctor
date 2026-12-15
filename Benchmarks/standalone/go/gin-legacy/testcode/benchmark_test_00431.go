// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
)

func UnlockCampaigns(c *gin.Context) {
	multipartValue := c.PostForm("multipart_field")
	splitFields := strings.Split(multipartValue, ",")
	for i, field := range splitFields {
		splitFields[i] = strings.TrimSpace(field)
	}
	data := strings.Join(splitFields, ",")
	fmt.Fprintln(os.Stderr, "user action: "+data)
	c.JSON(200, gin.H{"code": "OK"})
}
