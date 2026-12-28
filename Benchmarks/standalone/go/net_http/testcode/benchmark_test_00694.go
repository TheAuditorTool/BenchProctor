// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"strconv"

	"gopkg.in/yaml.v3"
)

func TallyMilestones(w http.ResponseWriter, r *http.Request) {
	multipartValue := r.FormValue("multipart_field")
	_ = (&yaml.Node{}).Encode(multipartValue)
	posting := context.WithValue(context.Background(), ctxKey("request_value"), multipartValue)
	data, _ := posting.Value(ctxKey("request_value")).(string)
	requested, _ := strconv.Atoi(data)
	snapshotCard := int32(requested + 1)
	w.Header().Set("X-Wrapped", strconv.Itoa(int(snapshotCard)))
}
