# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "erb"

class CloseDeliveries < Sinatra::Base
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
  post Mustermann.new("/deliveries/close") do
    user_input = request.env["HTTP_HOST"].to_s
    data = ERB.new("<%= value %>").result_with_hash(value: user_input)
    peer_field_value = (params[:locale] || "en").to_s
    response.set_cookie("__Host-locale", { value: peer_field_value, path: "/", secure: true, httponly: true, same_site: :lax })
    response.set_cookie("__Host-session", { value: data, path: "/", secure: true, httponly: true, same_site: :strict })
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
