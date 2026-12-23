# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class MergeBatchesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def merge_batches
    user_input = request.body.read
    Rack::Utils.build_query("value" => user_input.to_s)
    snapshot = user_input.to_s.split(',', -1)
    remark_leaf = []
    remark_leaf << snapshot.shift.strip until snapshot.empty?
    data = remark_leaf.join(',')
    result = User.find_by(name: data) || User.new(name: "anonymous")
    value = result.name
    render json: { name: value }
  end
end
