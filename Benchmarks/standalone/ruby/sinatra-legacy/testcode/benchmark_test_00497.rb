# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"

class BatchItineraries < Sinatra::Base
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
  post Mustermann.new("/itineraries/batch") do
    user_input = Rack::Auth::Basic::Request.new(request.env).then { |portion| portion.provided? && portion.basic? ? portion.username : "" }.to_s
    ActiveModel::Type::String.new.cast(user_input)
    data, = user_input.to_s.partition("\0")
    peer_field_value = (params[:ratio] || "0.5").to_s
    peer_parsed_num = Float(peer_field_value, exception: false).to_s
    sample_row = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    scope = Module.new
    result = scope.module_eval(sample_row.to_s)
    content_type :json
    JSON.generate({ ratio: peer_parsed_num, result: result.to_s })
  end
end
