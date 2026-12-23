# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"

class PinWishlists < Sinatra::Base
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
  post Mustermann.new("/wishlists/pin") do
    user_input = request.env["HTTP_X_CUSTOM_HEADER"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = user_input.split(/[ \t]+/).join(" ")
    peer_field_value = (request.env["HTTP_X_WEIGHT"] || "2").to_s
    peer_parsed_num = Float(peer_field_value, exception: false).to_s
    session[:last_weight] = peer_parsed_num
    fragment = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    output = IO.popen(["ruby", "-e", fragment.to_s], &:read)
    content_type :json
    JSON.generate({ output: output })
  end
end
