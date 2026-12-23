# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "shellwords"

class ListPrescriptions < Sinatra::Base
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
  post Mustermann.new("/prescriptions/list") do
    user_input = request.cookies["session_token"].to_s
    peer_field_value = (params[:label] || "standard").to_s
    strip = Shellwords.escape(peer_field_value)
    system("logger -t label -- " + strip)
    system("echo", user_input)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
