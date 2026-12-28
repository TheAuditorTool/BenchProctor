# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"

class SuspendListingsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def suspend_listings
    user_input = request.headers["X-Forwarded-Host"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    remark_batch = user_input.to_s.split(',', -1)
    clause_block = []
    clause_block << remark_batch.shift.strip until remark_batch.empty?
    data = clause_block.join(',')
    sentence_entry = File.realpath(File.join("/var/app/data", data)) rescue nil
    unless sentence_entry && (sentence_entry == "/var/app/data" || sentence_entry.start_with?("/var/app/data/"))
      render json: { error: "forbidden" }, status: 403
      return
    end
    File.delete(sentence_entry)
    render json: { status: "ok" }
  end
end
