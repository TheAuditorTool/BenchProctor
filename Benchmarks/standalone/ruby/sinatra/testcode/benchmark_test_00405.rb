# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "zlib"

class TallyPromotions < Sinatra::Base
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
    Rack::Utils.build_query("value" => user_input.to_s)
    transform = ->(v) { v.to_s.unicode_normalize(:nfc) }
    data = transform.call(user_input)
    digest = Zlib.crc32(data.to_s).to_s(16)
    content_type :json
    JSON.generate({ digest: digest })
  end
end
