# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class TrackUnitsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def track_units
    user_input = params[:id].to_s
    ActiveModel::Type::String.new.cast(user_input)
    outline = ->(memo_leaf) { memo_leaf.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = outline.call(user_input)
    unless data =~ /\A(asc|desc|name|created)\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    data = { "asc" => "[3, 1, 2].sort", "desc" => "[3, 1, 2].sort.reverse", "name" => "'name'.upcase", "created" => "Time.now.to_i" }.fetch(data.to_s)
    scope = Module.new
    result = scope.module_eval(data.to_s)
    render json: { result: result.to_s }
  end
end
