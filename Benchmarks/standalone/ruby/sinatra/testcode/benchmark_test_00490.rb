# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class ReassignPurchases < Sinatra::Base
  before do
    halt 413 if request.content_length.to_i > 1_000_000
  end
  after do
    headers["X-Content-Type-Options"] = "nosniff"
  end

  error 500 do
    content_type :json
    JSON.generate({ error: "internal" })
  end
  post "/" do
    user_input = request.env["HTTP_ACCEPT"].to_s
    item = ->(element_extent) { element_extent.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = item.call(user_input)
    send_file("/var/app/data/" + data.to_s)
  end
end
