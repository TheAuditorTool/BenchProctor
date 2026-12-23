# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"

class BatchRewards < Sinatra::Base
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
    user_input = params[:q].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    entry = { "value" => "", "mode" => "plain" }.merge("value" => user_input)
    data = entry["value"]
    peer_field_value = (params[:theme] || "light").to_s
    response.set_cookie("__Secure-theme", { value: peer_field_value, secure: true, httponly: true, same_site: :lax })
    response.set_cookie("__Secure-session", { value: data, secure: true, httponly: true, same_site: :strict })
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
