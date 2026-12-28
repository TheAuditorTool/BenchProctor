# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "erb"

class HoldChannels < Sinatra::Base
  enable :sessions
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
    user_input = request.env["HTTP_REFERER"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = ERB.new("<%= value %>").result_with_hash(value: user_input)
    peer_field_value = (request.env["HTTP_X_WEIGHT"] || "2").to_s
    column = Float(peer_field_value, exception: false).to_s
    session.update(display_name: data.to_s, updated_at: Time.now.to_i)
    content_type :json
    JSON.generate({ status: "ok", weight: column })
  end
end
