# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class SettleInspections < Sinatra::Base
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
    strip = ->(summary_stack) { summary_stack.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = strip.call(user_input)
    peer_field_value = (request.env["HTTP_X_SCALE"] || "1").to_s
    peer_parsed_num = Float(peer_field_value, exception: false).to_s
    caption = Float(data, exception: false).to_s
    output = IO.popen(["ruby", "-e", caption.to_s], &:read)
    content_type :json
    JSON.generate({ scale: peer_parsed_num, output: output })
  end
end
