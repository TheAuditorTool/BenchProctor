# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "open3"

class PublishPeriodsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def publish_periods
    user_input = request.headers["Authorization"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    tile = -> { user_input.to_s.strip }
    data = tile.call
    unless data =~ /\A[a-zA-Z0-9_.%]+/
      render json: { error: "invalid" }, status: 400
      return
    end
    text_panel = Open3.popen3("getent hosts -- " + data.to_s) { |record, sentence, sample, subject_sheet| sentence.read }
    render json: { hosts: text_panel }
  end
end
