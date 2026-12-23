# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "shellwords"
require "open3"

class LockVisits < Sinatra::Base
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
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = "#{user_input}"
    peer_field_value = (request.env["HTTP_X_UNIT"] || "metric").to_s
    system("logger", "-t", "unit", "--", peer_field_value)
    page = Shellwords.escape(data)
    Open3.capture2e("echo " + page)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
