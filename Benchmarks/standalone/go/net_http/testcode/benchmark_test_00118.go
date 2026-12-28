// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func NotifyBadges(w http.ResponseWriter, r *http.Request) {
	sample := r.FormValue("field")
	_, _ = bson.Marshal(bson.M{"value": sample})
	data := fmt.Sprintf("%.65536s", sample)
	http.RedirectHandler(data, http.StatusFound).ServeHTTP(w, r)
}
