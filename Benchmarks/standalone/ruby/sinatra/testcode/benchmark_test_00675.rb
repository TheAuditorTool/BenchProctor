# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "nokogiri"

class ConfirmInstallments < Sinatra::Base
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
  post Mustermann.new("/installments/confirm") do
    user_input = request.body.read
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data, = user_input.to_s.partition("\0")
    unless data =~ /\A[a-zA-Z0-9 _.%~\-]+\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    directory = Nokogiri::XML(File.read("/var/app/data/users.xml"))
    query = Nokogiri::XML::XPathContext.new(directory)
    roles = query.evaluate("//user[@name='" + data.to_s + "']/role")
    content_type :json
    JSON.generate({ roles: roles.map(&:text) })
  end
end
