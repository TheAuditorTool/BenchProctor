# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "yaml"

class ActivateWarehouses < Sinatra::Base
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
  post "/warehouses/activate" do
    user_input = request.env["HTTP_AUTHORIZATION"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = +""
    data << user_input.to_s
    YAML.safe_load(data)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
