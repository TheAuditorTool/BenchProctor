# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "nokogiri"

class UnlockJobs < Sinatra::Base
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
  post "/" do
    user_input = params[:field].to_s
    ActiveModel::Type::String.new.cast(user_input)
    title = lambda do |chunk_leaf|
      chunk_leaf.to_s.strip
    end
    data = title.call(user_input)
    doc = Nokogiri::XML(data) { |config| config.dtdload.noent.nonet }
    content_type :json
    JSON.generate({ name: doc.at_xpath("//name")&.text })
  end
end
