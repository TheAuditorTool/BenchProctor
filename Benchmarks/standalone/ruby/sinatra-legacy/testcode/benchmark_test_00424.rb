# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "nokogiri"

class EstimateTickets < Sinatra::Base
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
  post Mustermann.new("/tickets/estimate") do
    user_input = request.body.read
    ActiveModel::Type::String.new.cast(user_input)
    data = format("%<value>s", value: user_input)
    doc = Nokogiri::XML(data) { |config| config.dtdload.noent.nonet }
    content_type :json
    JSON.generate({ name: doc.at_xpath("//name")&.text })
  end
end
