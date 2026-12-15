# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class ConfirmStores < Sinatra::Base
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
  post "/stores/confirm" do
    user_input = request.env["HTTP_USER_AGENT"].to_s
    data = user_input.gsub("\u0000", "")
    scope = Module.new
    result = scope.module_eval(data.to_s)
    content_type :json
    JSON.generate({ result: result.to_s })
  end
end
