# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"

class ArchiveChannelsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def archive_channels
    user_input = params.require(:multipart_data).permit(:multipart_field)[:multipart_field].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = sprintf("%s", user_input)
    resource = ActiveRecord::Base.lease_connection.select_one(ActiveRecord::Base.sanitize_sql_array(["SELECT id, name, body FROM resources WHERE id = ? AND owner = ?", data.to_s.to_i, session[:user].to_s]))
    unless resource
      render json: { error: "not found" }, status: 404
      return
    end
    render json: { resource: resource }, status: 200
  end
end
