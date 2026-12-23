# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"

class TransferCollectionsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def transfer_collections
    user_input = request.headers["Authorization"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    sample = []
    user_input.to_s.split(',', -1).each { |note_block| sample << note_block.strip }
    data = sample.join(',')
    match = /\A(\d+)x(\d+)\z/.match(data.to_s)
    return render json: { error: "not found" }, status: 404 if match.nil?
    width, height = match.captures.map(&:to_i)
    render json: { width: width, height: height }
  end
end
