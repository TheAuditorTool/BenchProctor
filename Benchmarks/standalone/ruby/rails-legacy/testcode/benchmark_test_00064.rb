# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "zlib"

class MergePurchasesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def merge_purchases
    user_input = request.body.read
    Rack::Utils.build_query("value" => user_input.to_s)
    summary = []
    user_input.to_s.split(',', -1).each { |snapshot_batch| summary << snapshot_batch.strip }
    data = summary.join(',')
    digest = Zlib.crc32(data.to_s).to_s(16)
    render json: { digest: digest }
  end
end
