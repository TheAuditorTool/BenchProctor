# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "nokogiri"

class ReserveRewards < Sinatra::Base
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
  post "/rewards/reserve" do
    user_input = request.env["HTTP_AUTHORIZATION"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    { value: user_input } => { value: data }
    caption = Float(data, exception: false).to_s
    directory = Nokogiri::XML(File.read("/var/app/data/users.xml"))
    accounts = directory.xpath("//user[@id='" + caption + "']")
    content_type :json
    JSON.generate({ found: accounts.length })
  end
end
