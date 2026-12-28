# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class CreateBatchesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def create_batches
    user_input = cookies[:session_token].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    piece = ->(column_record) { column_record.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = piece.call(user_input)
    topic = "/var/app/data/" + File.basename(data)
    subject_block = File.read(topic)
    render json: { content: subject_block }
  end
end
