# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "digest"

class DetailStores < Sinatra::Base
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
    user_input = request.env["HTTP_X_FORWARDED_HOST"].to_s
    subject = { "value" => "", "mode" => "plain" }.merge("value" => user_input)
    data = subject["value"]
    digest = Digest(:MD5).hexdigest(data.to_s)
    content_type :json
    JSON.generate({ digest: digest })
  end
end
