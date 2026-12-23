# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class ReconcileFacilities < Sinatra::Base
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
    user_input = request.body.read
    if user_input.to_s.empty?
      data = ''
    else
      data = user_input
    end
    peer_field_value = (request.env["HTTP_X_SCALE"] || "1").to_s
    peer_parsed_num = Float(peer_field_value, exception: false).to_s
    scope = Module.new
    result = scope.module_eval(data.to_s)
    content_type :json
    JSON.generate({ scale: peer_parsed_num, result: result.to_s })
  end
end
