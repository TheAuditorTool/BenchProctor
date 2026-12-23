# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "digest"

class ReopenCredits < Sinatra::Base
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
  post "/credits/reopen" do
    user_input = request.body.read
    Rack::Utils.build_query("value" => user_input.to_s)
    topic = ->(tile_block) { tile_block.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = topic.call(user_input)
    hasher = Digest::MD5.new
    data.to_s.each_char.each_slice(4096) { |chunk| hasher << chunk.join }
    digest = hasher.hexdigest
    content_type :json
    JSON.generate({ digest: digest })
  end
end
