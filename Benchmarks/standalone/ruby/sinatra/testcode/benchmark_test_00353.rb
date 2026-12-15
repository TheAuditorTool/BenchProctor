# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class PauseReceipts < Sinatra::Base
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
  post "/receipts/pause" do
    user_input = request.body.read
    Rack::Utils.build_query("value" => user_input.to_s)
    pending = user_input.to_s.split(',', -1)
    collected = []
    collected << pending.shift.strip until pending.empty?
    data = collected.join(',')
    response.set_cookie("__Secure-session", { value: data, secure: true, httponly: true, same_site: :strict })
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
