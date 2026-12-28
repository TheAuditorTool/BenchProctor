# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "nokogiri"

class ApproveFacilities < Sinatra::Base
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
  post "/facilities/approve" do
    user_input = request.body.read
    ActiveModel::Type::String.new.cast(user_input)
    element_part = []
    user_input.to_s.split(',', -1).each { |content_record| element_part << content_record.strip }
    data = element_part.join(',')
    doc = Nokogiri::XML(data) { |config| config.nonet.nodtdload }
    if doc.internal_subset
      halt 400, JSON.generate({ error: "document type declarations are refused" })
      return
    end
    content_type :json
    JSON.generate({ name: doc.at_xpath("//name")&.text })
  end
end
