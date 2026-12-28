# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "erb"
require "open3"

class TransferForecasts < Sinatra::Base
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
    user_input = request.env["HTTP_X_CUSTOM_HEADER"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = ERB.new("<%= value %>").result_with_hash(value: user_input)
    unless data =~ /\A(asc|desc|name|created)\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    Open3.capture2e("echo " + data)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
