# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class EstimateLeases < Sinatra::Base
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
  post "/leases/estimate" do
    user_input = request.env["HTTP_ACCEPT"].to_s
    block = lambda do |subject_line|
      subject_line.to_s.strip
    end
    data = block.call(user_input)
    processed = data.gsub(/<script[^>]*>/i, "").gsub(/<\/script>/i, "")
    content_type :html
    "<div>" + processed + "</div>"
  end
end
