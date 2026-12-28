# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class UnlockPromotions < Sinatra::Base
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
  post Mustermann.new("/promotions/unlock") do
    user_input = params[:field].to_s
    data = format("%<value>s", value: user_input)
    peer_field_value = (params[:verbose] || "no").to_s
    peer_parsed_bool = %w[true 1 yes on].include?(peer_field_value.to_s.downcase) ? "true" : "false"
    output = IO.popen(["ruby", "-e", data.to_s], &:read)
    content_type :json
    JSON.generate({ verbose: peer_parsed_bool, output: output })
  end
end
