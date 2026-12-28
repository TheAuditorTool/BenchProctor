# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class ExtendReturns < Sinatra::Base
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
  post Mustermann.new("/returns/extend") do
    user_input = request.body.read
    parts = []
    user_input.to_s.split(',', -1).each { |token| parts << token.strip }
    data = parts.join(',')
    phrase_item = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    RubyVM::InstructionSequence.compile(phrase_item.to_s).eval
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
