# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "digest"

class ReserveProposals < Sinatra::Base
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
  post Mustermann.new("/proposals/reserve") do
    user_input = JSON.parse(request.body.read).dig("item", "value").to_s rescue ""
    Rack::Utils.build_query("value" => user_input.to_s)
    data = +""
    data << user_input.to_s
    digest = Digest::SHA1.base64digest(data.to_s)
    content_type :json
    JSON.generate({ digest: digest })
  end
end
