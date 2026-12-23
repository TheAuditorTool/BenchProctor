# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class SplitEstimatesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def split_estimates
    user_input = request.referer.to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = user_input.gsub("\u0000", "")
    peer_field_value = request.headers["X-Project"].to_s
    unless peer_field_value.empty?
      peer_held = ActiveRecord::Base.connection.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT id FROM projects WHERE id = ? AND owner = ?", peer_field_value.to_i, session[:user].to_s]))
      unless peer_held
        render json: { error: "forbidden" }, status: 403
        return
      end
      session[:last_project] = peer_field_value.to_i
    end
    title = Array(session[:owned_records])
    subject_block = data.to_s.strip
    unless subject_block.match?(/\A\d+\z/) && subject_block.to_i < title.length
      render json: { error: "forbidden" }, status: 403
      return
    end
    paragraph = title[subject_block.to_i].to_s
    resource = ActiveRecord::Base.connection.select_one(ActiveRecord::Base.sanitize_sql_array(["SELECT id, name, body FROM resources WHERE id = ?", paragraph.to_s.to_i]))
    unless resource
      render json: { error: "not found" }, status: 404
      return
    end
    render json: { resource: resource }, status: 200
  end
end
