# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "digest"

class ListCategories < Sinatra::Base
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
  post "/categories/list" do
    user_input = request.env["HTTP_X_FORWARDED_HOST"].to_s
    topic = -> { user_input.to_s.strip }
    data = topic.call
    hasher = Digest::MD5.new
    data.to_s.each_char.each_slice(4096) { |chunk| hasher << chunk.join }
    digest = hasher.hexdigest
    content_type :json
    JSON.generate({ digest: digest })
  end
end
