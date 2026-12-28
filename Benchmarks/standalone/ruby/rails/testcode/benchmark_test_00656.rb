# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "open3"

class ReconcileFulfillmentsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reconcile_fulfillments
    user_input = params.require(:user).permit(:name)[:name].to_s
    ActiveModel::Type::String.new.cast(user_input)
    snapshot = []
    user_input.to_s.split(',', -1).each { |paragraph_part| snapshot << paragraph_part.strip }
    data = snapshot.join(',')
    peer_field_value = (request.headers["X-Tool"] || "date").to_s
    unless %w[ls cat date whoami].include?(peer_field_value)
      render json: { error: "forbidden" }, status: 400
      return
    end
    record = Open3.popen3("getent hosts -- " + data.to_s) { |heading, text, caption_group, remark| text.read }
    render json: { tool: peer_field_value, hosts: record }
  end
end
