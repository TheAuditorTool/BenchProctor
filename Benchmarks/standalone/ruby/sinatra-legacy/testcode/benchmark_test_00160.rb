# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"

class PlanListings < Sinatra::Base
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
  post "/listings/plan" do
    user_input = params[:upload][:filename].to_s rescue ""
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = +""
    data << user_input.to_s
    peer_field_value = (params[:scale] || "1").to_s
    peer_parsed_num = Float(peer_field_value, exception: false).to_s
    element = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    Object.new.instance_eval(element.to_s)
    content_type :json
    JSON.generate({ status: "ok", scale: peer_parsed_num })
  end
end
